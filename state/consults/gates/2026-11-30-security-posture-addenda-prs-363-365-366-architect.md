*Filed by the custodian: the hand-back of the architect's security posture addenda for PRs 363, 365 and 366, each a read of the piece's own diff with no run (ADV-2026-11-29-06 item 2; ADV-2026-11-30-02 item 6). The custodian made the three diffs by git into D:/wt-data/posture-1130/, whose index.txt (934 bytes, sha256 9641fb1e0679ee7ca8258ebb7c854697eda9cd774d1429423d7242304b517fb9) names each diff's head, base, bytes and sha256, checked again at this filing. It is no gate verdict and takes no gate-log row. The architect (claude-opus-5-5) was dispatched as logged at 2026-11-30T01:47:24Z and received at 2026-11-30T01:54:00Z (date -u). By the facts script, its records run from 2026-11-30T01:47:17Z to 2026-11-30T01:51:57Z, 91 on claude-opus-5-5; its calls: Read 62, Glob 16, Grep 48, SubagentHandback 1; none of its calls names the main checkout as its starting folder. Its hand-back is below as received, with the harness indent removed; nothing is masked by the custodian. 16803 bytes, sha256 27e87e4d9e2d5bcbd667204f43e2afc808417c791cb97131ef396864951293fc. Its words are the architect's.*

---

POSTURE ADDENDA: PR 363 (a) changes nothing (b) changes nothing (c) changes nothing; PR 365 (a) changes nothing (b) changes nothing (c) changes nothing; PR 366 (a) changes nothing (b) changes nothing (c) changes nothing. Reviewed: cut/relink-after-refusal @ ae751e7eab0a4541dd94c701b2bc299cdd2e09c6; cut/colour-by-refill-keeps-the-view @ b6f021eed77418d05cb726f3f26103c2556e0a2b; cut/partitioned-ordinal-refusal-opens-the-identity-form @ 79f4380badd71679a0d28318b2f8514c7ab59bae. Each piece was read by its own diff in D:/wt-data/posture-1130/ (index.txt lines 1-3). Main's records were read at D:/wt/relink, which is main 26fe5604 plus PR 363's ten files.

These are addenda only. They rule nothing. Nothing was run and nothing was written. Every line number is at the piece's own head, counted from the diff's hunk headers. Everything here is paraphrase, apart from the three sentences of ADV-2026-11-29-06 item 2, which I use as that item gives them.

**The capabilities and the command list, at main and at the three heads.** They are the same at all four:
- `frontends/shell/src-tauri/capabilities/default.json` is the only file in that folder (by Glob), and it reads the same at D:/wt/relink, C:/dev/wt/cbr and D:/wt/read-1130c (lines 1-11: core:default, opener:default, dialog:default).
- D:/wt/relink stands for main here, because PR 363's diff touches neither file.
- The `invoke_handler` list at `frontends/shell/src-tauri/src/lib.rs:550-573` is the same at all three heads: 16 commands, plus the debug-only `binding_publish_prepare_e2e_destination`.
- This is the same file and list that the 2026-11-29 addenda recorded.

SUMMARY
- PR 363:
  - (a) changes nothing. The page now offers the existing re-link choice after one more refusal. The chosen file is one the user picks in the OS picker. The project file's own locator is still checked and still refused. No log, redaction, network or grant code changes.
  - (b) changes nothing. There is no data-plane, ticket, origin or token code in the diff. In protocol/, only doc lines and a spec note change.
  - (c) changes nothing. The page calls two commands that are already registered, `binding_pick_file` and `open_project` (with `relink`), from one more state. No command, registration or capability changes.
- PR 365:
  - (a) changes nothing. One optional flag keeps the camera across a Colour-by refill. Nothing is logged, sent or redacted differently.
  - (b) changes nothing. The refill mints and streams through the unchanged `viewportQuery`, `dataPlaneAttach` and `startStream` path.
  - (c) changes nothing. No invoke, command or capability is added or changed.
- PR 366:
  - (a) changes nothing. The fixed words of one engine refusal message and of its shell guidance change. The `detail` field and what the message carries otherwise do not.
  - (b) changes nothing. There is no admission code in the diff.
  - (c) changes nothing. No command, registration or capability is touched, and no form offer changes.

## PR 363 (cut/relink-after-refusal, head ae751e7e)

Item 2
(a) changes nothing. What I checked against docs/09 (Posture; Capability grants; Threats; Local listening sockets; Predicate admission; Telemetry):
- **The new behaviour is in the shell only.**
  - `relinkOffer` (`frontends/shell/src/admission/AdmissionPanel.tsx:145-158`) returns an offer in a second state: a reopen refused with the owner place `REOPEN_LOCATOR_REFUSAL_NOTICE` while nothing is in flight.
  - The refused block renders a button for it (:564-569), and the offer is computed at :497.
  - The button calls the existing `handleRelink` (:408-416, unchanged). That function calls `pickFile`, then reopens with `relink` set to the chosen file.
- **What docs/09 might reach.** KNOWN-LIMITATIONS item 69 gains the sentence that a file chosen after the refusal is opened with no check of the names on its path (`KNOWN-LIMITATIONS.md:533`). The kernel already behaved that way:
  - `kernel/src` is not in the diff;
  - the only product caller of `check_inside` is `data_at` (`kernel/src/project/mod.rs:1145`, by Grep at the head).
- The check on the project file's own `project-relative` locator is unchanged, and it still refuses.
- The file now opened unchecked is one the user picks in the native picker. It is not a path that comes from the project file. The plain Open GeoParquet path takes a picked file the same way, with no check of the names on its path.
- docs/09 names no path or link check. The diff adds no grant, network call, redaction, socket, predicate or telemetry code.
- Attribution and logging go through the existing calls:
  - `pickFile` records a name-only Console entry (`frontends/shell/src/skp/dialog.ts:11-23`, unchanged);
  - the re-link is the same `open_project` call that S11's route already made.
- The `locations.json` write that follows a re-link is existing behaviour.
- **The other reading, named and not ruled.** The human may read item 69's link check as part of what docs/09 covers, against a project file from an untrusted shared folder. On that reading, the piece adds one more state in which an unchecked open can happen, and only for a file the user picks by hand. I give "changes nothing" on three grounds:
  - docs/09 names no such check;
  - the locator that the project file carries is still refused;
  - the file opened is the user's explicit choice.

(b) changes nothing. What I checked:
- No file under protocol/data-plane/ is in the diff (pr363.stat:1-10). No ticket, origin, session-token or stream code is in it either.
- `protocol/skp/src/v0/commands.rs:782-784` changes the `OpenProjectRequest` doc comment only. No field, serde attribute or type changes.
- `protocol/skp/SKP-V0.md:1170-1176` adds a note that bumps no literal. `:1440` and `:1442` reword the `relink` bullet and add "the machine" bullet.
- `kernel/tests/project_relink_inside_folder_skp.rs` is a new test. It drives `open_project_command` and `save_project` from wire JSON, and no product code.

(c) changes nothing. What I checked:
- `pickFile` invokes `binding_pick_file` (dialog.ts:14), and `reopenPath` goes through `open_project`. Both are registered at lib.rs:558 and :561 at the head.
- No `#[tauri::command]`, no `invoke` string and no capability file is in the diff.
- The DEV hook `e2eRelinkFile` (AdmissionPanel.tsx:467-472) now reads `relinkOffer`. It is registered only under `isInstrumentedBuild()` (:461).

Item 3: the diff touches none of these by name: capabilities/, the shell's command registration, docs/09, ADR-019, ADR-020. It touches `protocol/skp/src/v0/commands.rs`, by doc lines only.

Item 4: no gate report says the three things in so many words, and none contradicts mine. The nearest lines, by paraphrase:
- build-gate-architect.md:39, the `OpenProjectRequest` doc is true and no field changed;
- :42, the change is in the shell only;
- :52, the picker and the call are the existing ones;
- :28, `check_inside` is called only in `data_at`.

The other reports:
- build-gate-reviewer.md:46 says there is no change to `kernel/src/**`. That report has no posture line.
- The advisor's merge check (merge-checks/PR-363-bf11959dc4f4.md:33) says the protocol/ change is a spec note and doc lines, with no type or code change. That agrees with my (b). It says nothing on the three things.
- The form names its class under §21a only (RELINK-AFTER-REFUSAL-AT-THE-RECORDED-PLACE-PREREGISTRATION.md:86-87, by paraphrase: an SKP contract edit, and item 69's check as a property under test). That is in §21a's terms, not the three things.

Coverage: the gates read 06a2825a, and the merge check read bf11959d. This addendum covers the whole diff from main 26fe5604 to ae751e7e.

## PR 365 (cut/colour-by-refill-keeps-the-view, head b6f021ee)

Item 2
(a) changes nothing. What I checked:
- **The product change is one optional `{ keepCamera: true }` argument, passed along a chain:**
  - the Colour-by effect passes it (`frontends/shell/src/App.tsx:2147`);
  - the candidate binding of `issueQueryRef` carries it (:1803; type at :1058);
  - `reissueUnrestricted` (`frontends/shell/src/residency/candidateArmSession.ts:1742`, :1770; type at :258) hands it on;
  - `resetFitForNewGeneration` (`frontends/shell/src/canvas/WorkingCanvas.tsx:1665-1669`; type at :198) receives it, and with it does not clear `hasAutoFitRef` (:1667).
- **Words only:** KNOWN-LIMITATIONS items 51 and 61 (`KNOWN-LIMITATIONS.md:466`, :507) and their comments, walkthrough row AC12, and an e2e README entry.
- **The e2e script** `frontends/shell/e2e/colour-refill.mjs` is operator-run harness code and does not ship. It reads the app's own session-log folder under `<profile>`'s Local AppData and sets a scratch LOCALAPPDATA.
- There is no grant, network, log-content, redaction, socket, predicate or telemetry code in the product hunks. The `logSessionEvent` references are in mocks in the tests only.

(b) changes nothing. What I checked:
- No protocol/, kernel/src or src-tauri/ file is in the diff (pr365.stat:1-12).
- The refill still issues its look through the existing `viewportQuery` (ticket mint), `dataPlaneAttach` and `startStream`. None of those is in the diff.
- The new tests mock those three, for example `candidateArmSession.refillKeepsView.test.ts`, the diff lines 787-798.
- The camera that is kept changes which boxes the existing control-plane query asks for. It does not change how a ticket is minted, redeemed or admitted (ADR-019 decisions 1-3), and it touches no origin or token code (ADR-020).

(c) changes nothing. No `invoke`, command, registration or capability file is in the diff. The new TS option is internal to the page and reaches no IPC.

Item 3: the diff touches none of capabilities/, the shell's command registration, docs/09, ADR-019 or ADR-020.

Item 4: no gate report says the three things in so many words. The nearest lines agree with mine:
- build-gate-architect.md:27 says there is no protocol or data-plane change.
- The reviewer's build gate and the fix narrow read have no posture line.
- The narrow read (:38, :91) describes the e2e's reading of the shared log folder as harness behaviour.
- The form names its class under §21a (COLOUR-BY-REFILL-KEEPS-THE-VIEW-PREREGISTRATION.md:13, by paraphrase: a property under test changes). That is not the three things.

Coverage: the gates read d636c3b6, 2095a7ac and c60660bd. This addendum covers the whole diff, from the merge-tree base 980f5c26 to b6f021ee.

Item 5: no, PR 363's change is not needed to read this diff against the three things. This diff touches no file of PR 363's code. Its only shared files are KNOWN-LIMITATIONS (items 51 and 61, not 69 or 73), the walkthrough (row AC12, not Part AE) and the e2e README (a new entry). I read PR 363's own diff whole for its addendum above, so nothing further was needed.

## PR 366 (cut/partitioned-ordinal-refusal-opens-the-identity-form, head 79f4380b)

Item 2
(a) changes nothing. What I checked:
- `engine/src/error.rs:392-395` changes the fixed words of the `IdentityOrdinalPartitionedUnsupported` Display. The `{detail}` interpolation is kept as it was, and no field is added or removed. Doc lines change at :182 and :189-192.
- `frontends/shell/src/admission/formatRefusal.ts:134-135` changes the guidance string. There is a new source comment at :124-132, and header doc lines change at :61-63 and :66-72.
- `KNOWN-LIMITATIONS.md:283-289` and its comment at :295 reword item 20.
- The rest is tests: `formatRefusal.test.ts` and the new `kernel/tests/partitioned_refusal_offers_no_declaration.rs`.
- What the message carries is unchanged: the same `detail` as before. So nothing new reaches the refusal block, the session log or the Console.
- There is no grant, network, redaction, socket, predicate or telemetry code.

(b) changes nothing. No protocol/, src-tauri/ or kernel/src file is in the diff (pr366.stat:1-5). The refusal is an engine open error and comes before any stream exists. No ticket, origin or token code is touched.

(c) changes nothing. What I checked:
- No invoke, command, registration or capability is touched.
- The new test imports `formFamilyForCode` and `nextFormFamily` from AdmissionPanel.tsx, which the diff does not touch. At the head, `formFamilyForCode` returns null for this code (D:/wt/read-1130c AdmissionPanel.tsx:31-36), so no form offer changes.

Item 3: the diff touches none of capabilities/, the shell's command registration, docs/09, ADR-019 or ADR-020.

Item 4: no gate report says the three things in so many words. The nearest lines agree with mine:
- build-gate-architect.md:94 says nothing is under protocol/ and there is no wire fixture.
- build-gate-reviewer.md:194 notes that the wire fixture and SKP-V0.md still hold the old message text. That is a record matter, not one of the three things.
- The form's line 85 says, by paraphrase, no security posture. That is in §21a's row terms, not the three things.

Coverage: the gates read 26cb8745, 8d1fe83a and 78a36aaa. This addendum covers the whole diff, from the merge-tree base a382d661 to 79f4380b.

Item 5: no, PR 365's change is not needed to read this diff against the three things. This diff touches none of PR 365's files except KNOWN-LIMITATIONS, and there only item 20, which PR 365 does not touch. Its one reach outside its own files is the read of `formFamilyForCode`, which I read at the head; it is not PR 365's code. I read PR 365's own diff whole for its addendum above.

FILES READ (Read, Grep and Glob only; nothing run, nothing written; nothing in the main checkout)
- D:/wt-data/posture-1130/:
  - index.txt (1-3);
  - pr363.stat, pr365.stat and pr366.stat (whole);
  - pr363.diff (whole, 1-626);
  - pr365.diff (whole, 1-1113, in parts, plus a grep of its hunk headers);
  - pr366.diff (whole, 1-290).
- D:/wt/relink (main's records, and PR 363's head):
  - state/directives/2026-11-29-advisor-ruling-adv-2026-11-29-06-….md (whole, 1-44);
  - state/consults/2026-11-26-advisor-draft-adv-2026-11-26-21-….md (grep, :17);
  - state/directives/2026-11-28-the-humans-message-….md (grep, :1, :7);
  - state/consults/gates/2026-11-29-security-posture-addenda-prs-350-353-356-358-architect.md (whole, 1-185);
  - state/consults/gates/2026-11-29-security-posture-addendum-pr-359-at-edb4e096-architect.md (whole, 1-67);
  - docs/09_Security_and_Privacy.md (whole, 1-64);
  - docs/adr/ADR-019-control-plane-admission-tickets.md (headings by grep; 40-127);
  - docs/adr/ADR-020-data-plane-origin-admission-for-an-embedded-consumer.md (headings by grep; 55-150). Lines 150-679 (Amendment 1, the origin selector) and the Corrigendum at :680 were not read: no diff touches lib.rs's setup, tauri.conf.json, origin or session code.
  - frontends/shell/src-tauri/capabilities/ (Glob; default.json, 1-11);
  - frontends/shell/src-tauri/src/ (grep for invoke_handler and generate_handler; lib.rs:546-577);
  - frontends/shell/src/skp/dialog.ts (whole, 1-37);
  - frontends/shell/src/admission/AdmissionPanel.tsx (grep for handleRelink, 408-422; grep for isInstrumentedBuild and registerE2eHook);
  - kernel/src/project/mod.rs (grep for relink, check_inside and data_at);
  - kernel/src (grep for `check_inside(`);
  - governance/forms/frontends/RELINK-AFTER-REFUSAL-AT-THE-RECORDED-PLACE-PREREGISTRATION.md (grep, :85-87, :427, :433);
  - governance/forms/frontends/COLOUR-BY-REFILL-KEEPS-THE-VIEW-PREREGISTRATION.md (grep);
  - governance/forms/frontends/PARTITIONED-ORDINAL-REFUSAL-OPENS-THE-IDENTITY-FORM-PREREGISTRATION.md (grep, :85, :319);
  - state/consults/gates/2026-11-23-relink-after-refusal-at-the-recorded-place-build-gate-architect.md (whole, 1-228);
  - state/consults/gates/2026-11-23-relink-after-refusal-at-the-recorded-place-build-gate-reviewer.md (greps);
  - state/consults/merge-checks/ (Glob); PR-363-bf11959dc4f4.md (whole, 1-42);
  - state/consults/gates/*colour-by-refill-keeps-the-view* (Glob, 6 files; greps across them);
  - 2026-11-24-colour-by-refill-keeps-the-view-build-gate-architect.md (1-40);
  - 2026-11-23-colour-by-refill-keeps-the-view-build-gate-reviewer.md (grep);
  - state/consults/gates/*partitioned-ordinal-refusal-opens-the-identity-form* (Glob, 4 files; greps across the build gates);
  - 2026-11-24-…-build-gate-architect.md (5-34);
  - 2026-11-24-…-build-gate-architect-attempt-2.md (5-54).
- C:/dev/wt/cbr (PR 365 at b6f021ee):
  - frontends/shell/src-tauri/capabilities/ (Glob; default.json, 1-11);
  - frontends/shell/src-tauri/src/ (grep; lib.rs:546-577).
- D:/wt/read-1130c (PR 366 at 79f4380b):
  - frontends/shell/src-tauri/capabilities/ (Glob; default.json, 1-11);
  - frontends/shell/src-tauri/src/ (grep; lib.rs:546-577);
  - frontends/shell/src/admission/AdmissionPanel.tsx (grep, formFamilyForCode, 31-39).

REPORT PATH: state/consults/gates/2026-11-30-security-posture-addenda-prs-363-365-366-architect.md
