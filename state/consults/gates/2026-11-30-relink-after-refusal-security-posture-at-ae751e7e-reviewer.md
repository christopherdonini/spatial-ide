*Filed by the custodian: the hand-back of the reviewer's security posture sentence for PR 363 (cut/relink-after-refusal) at ae751e7eab0a4541dd94c701b2bc299cdd2e09c6 (ADV-2026-11-30-04 item 3), one read with no run, in D:/wt/relink and in the read checkout D:/wt/read-1130d at main's 0e970c0b. It read the ruling from a byte copy at D:/wt-data/posture-1130/ADV-2026-11-30-04.md (3918 bytes, sha256 fb32104052618dbf0460cef4fe4ac1de5700a1a273d3dcfabef4df59f9a06825, equal to the filed ruling `state/directives/2026-11-30-advisor-ruling-adv-2026-11-30-04-pr-363-the-reopen-suite-runs-once-and-the-reviewer-says-the-posture-sentence-before-the-merge-check.md`) and the architect's addendum `state/consults/gates/2026-11-30-security-posture-addenda-prs-363-365-366-architect.md`. It is no gate verdict and takes no gate-log row. Where it differs from the architect, under (a), it goes to the advisor (ADV-2026-11-27-10 item 2). The reviewer was dispatched as logged at 2026-11-30T02:19:19Z and received at 2026-11-30T02:39:35Z (date -u). By the facts script, its records run from 2026-11-30T02:18:41Z to 2026-11-30T02:22:19Z, 46 on claude-opus-5-5; its calls: Read 26, Bash 26, Grep 6, SubagentHandback 1; 13 of its calls name the main checkout only as the shell's starting folder. Its hand-back is below as received, with the harness indent removed; nothing is masked by the custodian. 10783 bytes, sha256 9c9a7f42cd384a6c972b03bb202593ce3b3d33a485e380c6daf93eccf796d883. Its words are the reviewer's.*

---

POSTURE AT ae751e7e (reviewer): (a) changes nothing (b) changes nothing (c) changes nothing (cut/relink-after-refusal @ ae751e7eab0a4541dd94c701b2bc299cdd2e09c6)

I read the files and ran nothing. Everything below is my paraphrase, except the three sentences from ADV-2026-11-29-06 item 2, which I use in the form that item gives them. Line numbers are at ae751e7e. I checked the piece's diff by `git diff --stat 26fe5604..ae751e7e`: it is the same ten files as pr363.stat. The same diff restricted to `kernel/src`, `protocol/data-plane`, `frontends/shell/src-tauri` and `docs` is empty.

## WHAT YOU SAY

### 1. The three sentences

(a) changes nothing.
- **What I checked.** Nothing in the diff touches what docs/09 names: network access or grants, attribution and logging, credentials and redaction, sockets, predicate admission, telemetry.
- **The only product change** is in the shell.
  - `relinkOffer`, the function that decides when the "choose the file again" offer appears (`frontends/shell/src/admission/AdmissionPanel.tsx:152-158`), now also offers it after a reopen is refused with the place `REOPEN_LOCATOR_REFUSAL_NOTICE`, while nothing is in flight.
  - The offer is computed at :497, and its button is at :564-569.
  - The button calls the existing `handleRelink` (:408-416). That runs the native picker through `pickFile`, which logs a name-only Console entry (`frontends/shell/src/skp/dialog.ts:11-23`), and then the existing `open_project` call with `relink` set.
- **The rest of the diff is words and tests.** Notice strings (`frontends/shell/src/project/reopenNotices.ts:334`, :345), KNOWN-LIMITATIONS items 69 and 73 (`KNOWN-LIMITATIONS.md:533-534`, :548-550), the SKP-V0 note and §12.3 bullets, a doc comment in `protocol/skp/src/v0/commands.rs`, a walkthrough Part, an e2e step, and tests.
- **Item 69's check is not changed by the diff.** My reading of whether it falls under docs/09 is in item 2.

(b) changes nothing.
- No file under `protocol/data-plane/`, `kernel/src/` or `frontends/shell/src-tauri/` is in the diff.
- No ticket, stream handle, token, origin or `DataPlaneConfig` code is in the diff. Those are the subjects of ADR-019's Decision 1-6 and ADR-020's Decision and Amendment 1.
- `protocol/skp/src/v0/commands.rs:782-784` changes only the `OpenProjectRequest` doc comment. No field, serde attribute or type changes.

(c) changes nothing.
- `frontends/shell/src-tauri/capabilities/default.json` is the only capability file. It is unchanged and holds `core:default`, `opener:default` and `dialog:default`.
- The `invoke_handler` list (`frontends/shell/src-tauri/src/lib.rs:550-573`) is unchanged.
- The page calls only `binding_pick_file` (:561) and `open_project` (:558), which were already registered, with the same request shape.
- The diff adds no `#[tauri::command]`, no new `invoke` string and no capability.
- One thing that is not a change, named so it is not misread. The page could already send any `relink` path through `open_project`, and the kernel already took a `relink` whatever the earlier reply was (`kernel/src/project/mod.rs:769-772`, :809-811). The piece does not widen that.

### 2. Under (a): is item 69's check part of what docs/09 covers?

**What docs/09 says** (`docs/09_Security_and_Privacy.md`, whole, 1-64; paraphrase):
- Posture: local-first, no network without a grant, every action attributable and logged.
- Scoped, expiring capability grants.
- Threats it designs for: prompt injection from data (filenames and metadata are untrusted input to the AI), plugin escape, credential leakage, irreversible actions.
- The data plane's loopback socket, token and origin.
- Predicate admission, telemetry, and a to-be-specified list (audit retention, allowed domains, data licensing).
- It names no check of a path, a link or containment, and no trust rule for a project file or a shared folder.

**What the decision record says.** The check is held by ADR-036 §5, "Containment" (`docs/adr/ADR-036-project-folder-step-record-and-dataset-reference.md:102-104`):
- It is stated as part of the dataset-reference format: the resolver walks from the folder, refuses every link and junction below it, and opens only an existing regular file.
- That rule cites no docs/09.
- docs/09 appears in the ADR only in its Related line (:7) and in the redaction clause at :59.
- The human's ruling on ADR-036's block gave the rule's last sentence in their own words (`state/directives/2026-10-21-adr-036-block-ruled-open-a-c-b1-words-open-w-sentence-adr-022-amendment-2-steps-file.md:10`). It names neither docs/09 nor security.
- I found no re-link rule in ADR-036 beyond :77 and :237.

**What the kernel does.**
- The check is `check_inside` (`kernel/src/project/resolver.rs:165-188`). Its doc (:145-164) grounds it in ADR-036 and §2.5 of the B2-1C form, not docs/09.
- Its only product caller is `data_at` (`kernel/src/project/mod.rs:1138-1154`, the call at :1145).
- `Projects::open_project` (`mod.rs:703-889`) uses a `relink` before `data_at` (:809-815), so a chosen file never goes through `check_inside`. That was already so at base: `kernel/src` is not in the diff.

**My reading from the record.** The check is ADR-036's containment rule. It is not among what docs/09 covers as written. On that reading, "changes nothing" holds.

**What the diff does to the check.** No code of the check changes. What changes is what an operator can reach.
- At base, the shipped app opened a project whose file records a `project-relative` locator only after `check_inside` passed. In that case `data_at` returns at :1145 and never gives `not_found`, and at base the re-link was offered only after `not_found`.
- At head, after a refusal at the recorded place, the user can open such a project on a file they pick by hand, with no check. KNOWN-LIMITATIONS.md:533 (item 69's new last sentence) and :549 (item 73) say so.
- **What bounds it:**
  - The refused locator itself is never followed.
  - The offer comes only for `skp.project_target_unresolvable` with a `locator` (`frontends/shell/src/project/openProject.ts:96`). A link or a wrong kind gives another code and no offer.
  - In ordinary use, that code with a locator comes only from a missing or unreadable name (`mod.rs:988-989`). Its other two sources are not reached in ordinary use: a locator that is not canonical (`mod.rs:981`) is refused earlier by the reader (`kernel/src/dataset_ref.rs:560`), and the folder failing at the check (`mod.rs:982-983`) needs the folder removed between the read and the check.
  - In a shipped build the file comes from the native picker. The hook slot is read only when `isInstrumentedBuild()` is true (`AdmissionPanel.tsx:310-315`; `frontends/shell/src-tauri/src/commands.rs:319-331`).
  - A later save judges the locators again (`resolver.rs:66-98`), so a chosen file reached through a link is recorded machine-only.
- **On the architect's other reading** (item 69's check counted as part of what docs/09 covers), this added unchecked route is a loosening. The honest sentence for (a) would then be "changes", at `AdmissionPanel.tsx:152-158`, :497 and :564-569, with the words at `KNOWN-LIMITATIONS.md:533` and :549. My sentence rests on the record not placing the check under docs/09. The advisor should know that the answer turns on that one reading.

### 3. What would refute each sentence

**(a)** Any of these would make it "changes":
- A record (docs/09, an ADR amendment, or a ruling of the human) that places item 69's check, or a project file's trust, under docs/09.
- `kernel/src` in the diff touching `check_inside`, `data_at`, or the `relink` precedence in `open_project`.
- A shipped-build route that fills `relink` from something other than the native picker.
- The offer given after `skp.project_target_through_link` or `skp.project_target_wrong_kind`.
- Logging, redaction, network or grant code in the diff.

**(b)** It would be refuted if any of these were in the diff:
- a file under `protocol/data-plane/`, the kernel's stream registry, ticket, token or origin code, `tauri.conf.json`, or `lib.rs`'s setup;
- a change in `commands.rs` beyond doc lines.

**(c)** It would be refuted by any of these in the diff:
- a change to `capabilities/` or to the `invoke_handler` list;
- a new `#[tauri::command]` or a new `invoke` string;
- a change to `OpenProjectRequest`'s fields.

### 4. Where my sentences differ from the architect's addendum

The words of the sentences are the same: "changes nothing" for (a), (b) and (c). One difference, named and not ruled:
- On the other reading, the architect still gives "changes nothing", on three grounds (`state/consults/gates/2026-11-30-security-posture-addenda-prs-363-365-366-architect.md:47-50`).
- My reading is that on that other reading the sentence would be "changes": a loosening, at the lines in item 2.
- I give "changes nothing" only because, by the record, the check is not under docs/09.

## FILES READ

D:/wt-data/posture-1130:
- `ADV-2026-11-30-04.md`: 1-29.
- `pr363.stat`, `index.txt`: whole.
- `pr363.diff`: whole, 1-626.

D:/wt/read-1130d:
- `state/directives/2026-11-29-advisor-ruling-adv-2026-11-29-06-…md`: whole, 1-44.
- `state/consults/gates/2026-11-30-security-posture-addenda-prs-363-365-366-architect.md`: whole, 1-181.

D:/wt/relink, at ae751e7e:
- `docs/09_Security_and_Privacy.md`: whole, 1-64.
- `docs/adr/ADR-036-project-folder-step-record-and-dataset-reference.md`: 1-8, 95-110, 230-240, headings by grep, and a grep for link, re-link, docs/09, security and containment.
- `state/directives/2026-10-21-adr-036-block-ruled-open-a-c-b1-words-open-w-sentence-adr-022-amendment-2-steps-file.md`: whole, 1-15.
- `KNOWN-LIMITATIONS.md`: items 69 and 73, as the diff gives them, with head line numbers 532-534 and 548-550 by grep.
- `kernel/src/project/mod.rs`: 660-919, 976-995, 1125-1164, and a grep for check_inside, data_at and relink.
- `kernel/src/project/resolver.rs`: 1-196.
- `kernel/src/dataset_ref.rs`: grep for in_canonical_form.
- `kernel/src/project/file.rs`: grep for in_canonical_form.
- `protocol/skp/src/v0/error.rs`: 297-354, by grep.
- `docs/adr/ADR-019-control-plane-admission-tickets.md`: headings, 42-91.
- `docs/adr/ADR-020-data-plane-origin-admission-for-an-embedded-consumer.md`: headings, 55-124, 150-160, 652-693.
- `frontends/shell/src-tauri/capabilities/`: listing; `default.json` whole.
- `frontends/shell/src-tauri/src/lib.rs`: 550-576.
- `frontends/shell/src-tauri/src/commands.rs`: 204-229, 319-344.
- `frontends/shell/src/admission/AdmissionPanel.tsx`: 145-158, 305-315, 404-425, 560-570, and a grep.
- `frontends/shell/src/skp/dialog.ts`: whole, 1-37.
- `frontends/shell/src/project/openProject.ts`: 88-98.

REPORT PATH: state/consults/gates/2026-11-30-relink-after-refusal-security-posture-at-ae751e7e-reviewer.md
